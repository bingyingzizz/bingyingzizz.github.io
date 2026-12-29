# gcd 整环　`def.gcd-domain`
gcd 整环：任意两元素都有最大公因子
layer 11 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.gcd-domain)　·　[节点索引](../index.md)

整环 $A$ 叫 gcd 整环，若任意 $a,b\in A$ 都存在最大公因子。最大公因子的定义不要求所有这样的对都有最大公因子，此处的整环类则要求全部都有。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.gcd-domain.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.gcd-domain.3.md)

refs: University of Toronto, Rings and Modules (Selick lecture notes), Definition 2.2.10 and Proposition 2.2.11, p. 59 (PDF p. 5)；University of Toronto, Rings and Modules (Selick lecture notes), Proposition 2.7.8, p. 82 (PDF p. 28)（UFD 特例）；S. Friedland, Domains, Modules and Matrices, Definition 1.2.1, p. 4

## 说明
最大公因子允许相差单位因子。两种得到 gcd 整环的情形见 `prop.ufd-gcd` 和 `prop.bezout-gcd`。最大公因子与线性表示的区别见 `ex.gcd-without-bezout`。

引用：`def.gcd-domain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
