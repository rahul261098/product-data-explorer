import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('categories/:slug')
  async getProducts(@Param('slug') slug: string, @Query() query: { page: number; limit: number; search?: string }) {
    return this.productsService.getProducts(slug, query);
  }

  @Get(':id')
  async getProductDetail(@Param('id') id: number) {
    return this.productsService.getProductDetail(id);
  }
}