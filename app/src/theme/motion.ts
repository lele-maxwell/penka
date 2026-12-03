// Helpers that tag a View or Text for the web CSS layer (web.ts). Spread the result on the element:
//   <View {...anim('up', 2)} />   fades and slides in, 120 ms after the page opens
//   <Pressable {...ds({ press: '1' })} />   shrinks slightly when pressed
// React Native on phones ignores `dataSet`, so these are safe everywhere.
type DataSet = { dataSet?: Record<string, string> };

export type Anim =
  'up' | 'fade' | 'panel' | 'bar' | 'barx' | 'reveal' | 'spin' | 'float' | 'toast' | 'pop' | 'blob' | 'wifi';

export const anim = (name: Anim, delay?: number): DataSet => ({
  dataSet: delay ? { a: name, d: String(Math.min(10, delay)) } : { a: name },
});

export const ds = (o: Record<string, string>): DataSet => ({ dataSet: o });
