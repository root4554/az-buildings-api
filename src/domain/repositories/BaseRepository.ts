export interface FindManyOptions<F = any> {
  skip?: number;
  take?: number;
  where?: F;
  orderBy?: any;
}

export interface BaseRepository<T, CreateDTO, UpdateDTO, Filter = any> {
  create(data: CreateDTO): Promise<T>;
  findById(id: string): Promise<T | null>;
  findMany(options?: FindManyOptions<Filter>): Promise<T[]>;
  update(id: string, data: UpdateDTO): Promise<T>;
  delete(id: string): Promise<void>;
}
