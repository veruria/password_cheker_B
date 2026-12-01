inport{readFileSync}from 'node:fs';
/**
1行目はnode:fs（標準モジュールファイルシステム）から｛｝内の関数を読み込むコード
*/
export const read = (name) => readFileSync(new URL(`../${name}`,inport.metal.utl),'utf8);
/**
指定されたファイルをUTF-8として読み込み、その内容を文字列で返す関数を他のファイルから使えるようにしている。

*/                                           
