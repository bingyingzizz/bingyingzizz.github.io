# 中国剩余定理（环论形式）　`thm.crt-rings`
中国剩余定理：互素理想给出环的直积分解
layer 21 · 定理 · 整环与分解 · 抽象代数
[在星图里打开](../#n=thm.crt-rings)　·　[节点索引](../index.md)

特例 · [中国剩余定理（整数）](./thm.crt.md) · [多项式商环的中国剩余分解](./cor.poly-quotient-crt.md)

设 $I, J$ 是交换含幺环 $A$ 的两个理想且 $I + J = A$。则

$$A/(I \cap J) \;\cong\; A/I \times A/J, \qquad a+(I\cap J) \longmapsto (a \bmod I,\ a \bmod J) .$$

更一般地：若 $k\ge1$ 且 $I_{1}, \cdots, I_{k}$ 两两互素，则

$$A\Big/\bigcap_{i} I_{i} \;\cong\; \prod_{i=1}^{k} A/I_{i} .$$

## 它能推出什么 / 谁在用它
- ⇒ [`cor.poly-quotient-crt`](../nodes/cor.poly-quotient-crt.md) 多项式商环的中国剩余分解

- …另有出边，续页见 [第 4 页](./thm.crt-rings.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.crt-rings.2.md)

refs: The Stacks Project, Lemma 10.15.4 (1), Tag 00DT

> 说明见 `notes/thm.crt-rings.md`

引用：`thm.crt-rings`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
