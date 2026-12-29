# 无环层的固定覆盖判据　`prop.acyclic-equivalent-conditions`
无环性等价于每个固定覆盖的正次 Čech 上同调消失
layer 49 · 命题 · 层上同调 · 同调代数
[在星图里打开](../#n=prop.acyclic-equivalent-conditions)　·　[节点索引](../index.md)

所属主题 · [无环层](./def.acyclic-sheaf.md)

设 $M$ 是有纤维积的小景 $\mathcal C$ 上的阿贝尔层。则 $M$ 无环当且仅当对每个对象 $X$ 的每个覆盖族 $\mathfrak X$ 及每个 $n>0$，都有
$$H^n(\check C^\bullet(\mathfrak X,M))=0.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.acyclic-equivalent-conditions.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.49, p. 140

## 说明
这里直接检验单个覆盖族的复形。比较 `prop.acyclic-iff-cech`，那里检验沿各对象的覆盖筛取滤过余极限之后的上同调。

引用：`prop.acyclic-equivalent-conditions`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
