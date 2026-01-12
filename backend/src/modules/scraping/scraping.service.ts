import { Injectable, Logger } from '@nestjs/common';
import { PlaywrightCrawler } from 'crawlee';
import { PrismaService } from '../../prisma/prisma.service';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class ScrapingService {
  private readonly logger = new Logger(ScrapingService.name);

  constructor(
    private prisma: PrismaService,
    @InjectQueue('scraping') private scrapingQueue: Queue,
  ) {}

  async scrapeNavigation() {
    const cached = await this.prisma.navigation.findFirst({
      where: { lastScrapedAt: { gt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
    });
    if (cached) return;

    await this.scrapingQueue.add('scrape-navigation', { url: 'https://www.worldofbooks.com/' });
  }

  // Processor in scraping.processor.ts
  async handleScrapeNavigation(job) {
    const crawler = new PlaywrightCrawler({
      requestHandler: async ({ page }) => {
        await page.waitForTimeout(5000); // Delay
        const headings = await page.$$eval('.nav-item', (els) =>
          els.map((el) => el.textContent?.trim()).filter(Boolean),
        );
        for (const title of headings) {
          await this.prisma.navigation.upsert({
            where: { slug: this.slugify(title) },
            update: { lastScrapedAt: new Date() },
            create: { title, slug: this.slugify(title) },
          });
        }
      },
      maxConcurrency: 1,
    });
    await crawler.run([job.data.url]);
  }

  // Similar methods for categories, products, details (expand with selectors for World of Books)
  private slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]/g, '-');
  }
}