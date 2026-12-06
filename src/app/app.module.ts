import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from './core/services/user.service';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { UserController } from './presentation/controllers/user.controller';
import { DatabaseClient } from './infrastructure/adapters/database.client';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [
    DatabaseClient,
    UserRepository,
    UserService,
    UserController
  ]
})
export class AppModule {}