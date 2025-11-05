import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import httpMock from 'node-mocks-http';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should can say hello', async ()=>{
    const response = await controller.getNama('Test')
    expect(response).toBe('Hallow, Test')
  })

  it('Shold can cookie', async()=>{
    const response = httpMock.createResponse();
    controller.setCookie('Test', response as any)

    expect(response._getStatusCode()).toBe(200)
    expect((response as any).cookies['name'].value).toBe('Test');
  })

});
