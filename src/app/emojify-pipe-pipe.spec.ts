import { EmojifyPipe } from './emojify-pipe-pipe';

describe('EmojifyPipePipe', () => {
  it('create an instance', () => {
    const pipe = new EmojifyPipe();
    expect(pipe).toBeTruthy();
  });
});
