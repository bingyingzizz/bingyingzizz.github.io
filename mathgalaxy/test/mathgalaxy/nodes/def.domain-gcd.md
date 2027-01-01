# 整环的最大公因子　`def.domain-gcd`
整环的最大公因子
layer 10 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.domain-gcd)　·　[节点索引](../index.md)

特例 · [最大公因数](./def.gcd.md)

设 $R$ 是整环，$a,b\in R$。若 $d\in R$ 满足 $d\mid a$、$d\mid b$，且对任意 $c\in R$，由 $c\mid a$ 及 $c\mid b$ 可推出 $c\mid d$，则称 $d$ 是 $a,b$ 的一个最大公因子，记作 $d\sim\gcd(a,b)$（选定代表时也写 $d=\gcd(a,b)$）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.domain-gcd.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.domain-gcd.3.md)

refs: University of Toronto, Rings and Modules (Selick lecture notes), Definition 2.2.10 and Proposition 2.2.11, p. 59 (PDF p. 5)

## 说明
不要求任意给定的两元一定存在最大公因子。若存在则唯一到相伴，见 `prop.associates-principal-ideals`：任意两个这样的公因子相互整除，因而生成同一主理想。$a=b=0$ 时取 $d=0$。整数最大公因数在两元不全为零时选取正代表。

引用：`def.domain-gcd`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
