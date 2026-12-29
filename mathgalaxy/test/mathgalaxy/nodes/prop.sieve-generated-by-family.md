# 族生成的筛　`prop.sieve-generated-by-family`
$R=\bigcup_{i\in I}\operatorname{im}(h_{f_i})$
layer 11 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.sieve-generated-by-family)　·　[节点索引](../index.md)

所属主题 · [筛](./def.sieve.md)

设 $(f_i:X_i\to X)_{i\in I}$ 是一族箭头。它们生成的筛 $R$ 是可表预层 $h_X$ 中各像子预层的并。对任意对象 $Y$，
$$R(Y)=\bigcup_{i\in I}\{f_i g:g:Y\to X_i\}\subseteq\operatorname{Hom}(Y,X).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.sieve`](../nodes/def.sieve.md) 筛：验证对预合成封闭和最小性　[proofs/imp.sieve-generated-by-family.md](../proofs/imp.sieve-generated-by-family.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 3.10

- …另有入边，续页见 [第 2 页](./prop.sieve-generated-by-family.2.md)

## 说明
两条箭头的像可以重叠。例如把同一恒等态射列两次，生成的仍是最大筛。若取不交并，就会把每个分解重复计数。

引用：`prop.sieve-generated-by-family`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
