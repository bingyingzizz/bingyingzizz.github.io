# 主理想升链条件（ACCP）　`def.accp-domain`
主理想升链条件（ACCP）
layer 10 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.accp-domain)　·　[节点索引](../index.md)

整环 $R$ 满足主理想升链条件（ACCP），若任意主理想升链 $(a_1)\subseteq(a_2)\subseteq\cdots$ 最终稳定，即存在 $N$ 使对所有 $n\ge N$，$(a_n)=(a_N)$。

## 为什么成立（入边，证明在 proofs/）
- [`def.int-domain`](../nodes/def.int-domain.md) 整环：用到了定义 整环　[proofs/dep.r104-int-domain-for-accp-domain.md](../proofs/dep.r104-int-domain-for-accp-domain.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.accp-domain.3.md)

refs: The Stacks Project, Commutative Algebra, §10.120, Lemma 10.120.3 (Tag 034R), p. 288, condition (1)

- …另有入边，续页见 [第 2 页](./def.accp-domain.2.md)

## 说明
只要求主理想升链稳定，不等同于所有理想的升链条件。它保证不可约分解的存在，见 `prop.accp-factorization`。

引用：`def.accp-domain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
