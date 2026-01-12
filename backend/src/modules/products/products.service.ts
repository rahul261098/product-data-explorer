import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ScrapingService } from '../scraping/scraping.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService, private scrapingService: ScrapingService) {}

  async getProducts(slug: string, query: any) {
    await this.scrapingService.scrapeCategoryProducts(slug);
    const where = { category: { slug } };
    if (query.search) where['title'] = { contains: query.search, mode: 'insensitive' };
    return this.prisma.product.findMany({
      where,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
      include: { details: true },
    });
  }

  async getProductDetail(id: number) {
    await this.scrapingService.scrapeProductDetail(id);
    return this.prisma.product.findUnique({
      where: { id },
      include: { details: true, reviews: true },
    });
  }
}