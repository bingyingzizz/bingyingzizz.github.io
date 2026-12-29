# 只需有限生成理想　`thm.lambek`
平坦性的有限生成右理想判据
layer 25 · 定理 · 平坦模 · 同调代数
[在星图里打开](../#n=thm.lambek)　·　[节点索引](../index.md)

所属主题 · [平坦模](./def.flat-module.md)

设 $R$ 是任意含幺环，$M$ 是左 $R$-模。则 $M$ 平坦，当且仅当对每个有限生成右理想 $I\subseteq R$，乘法映射

$$I \otimes_{R} M \longrightarrow M, \qquad a \otimes m \longmapsto a m$$

都是单射；也等价于 $\operatorname{Tor}_{1}^{R}(R/I,\ M) = 0$ 对每个有限生成右理想 $I$ 成立。

（交换环上不必区分左右理想。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.lambek.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.lambek.4.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, Proposition 3.2.4, pp. 69–70（任意右理想判据，有限生成化见证明）；Rotman, An Introduction to Homological Algebra (2nd ed.), flatness tested on finitely generated ideals

> 说明见 `notes/thm.lambek.md`

引用：`thm.lambek`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
