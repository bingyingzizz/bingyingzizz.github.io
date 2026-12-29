# 群同态的像　`def.group-image`
群同态的像
layer 7 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.group-image)　·　[节点索引](../index.md)

一般概念 · [像 / 余像](./def.image.md)

群同态 $\varphi:G\to H$ 的**像**是它在目标群中取到的所有值组成的集合，即
$$\operatorname{im}\varphi=\varphi(G)=\{\varphi(g):g\in G\}.$$

## 它能推出什么 / 谁在用它
- 被 [`prop.grp-kernel-image`](../nodes/prop.grp-kernel-image.md) 群范畴中的核与像 用

- …另有出边，续页见 [第 3 页](./def.group-image.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.group-image.2.md)

refs: J. S. Milne, Group Theory, v4.01, Theorem 1.45, p. 22；B. Le Stum, An introduction to condensed mathematics, Definition 1.3.11

## 说明
像是目标群的子群，其含入给出范畴中的像。与核不同，像未必正规。例如在三次对称群中，由换位 $(12)$ 生成的子群经包含映射得到的像就是它自身，但用 $(23)$ 共轭会把 $(12)$ 变成 $(13)$。

引用：`def.group-image`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
