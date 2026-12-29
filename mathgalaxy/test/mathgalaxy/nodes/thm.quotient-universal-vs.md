# 商空间的万有性质　`thm.quotient-universal-vs`
商空间的万有性质
layer 22 · 定理 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=thm.quotient-universal-vs)　·　[节点索引](../index.md)

一般结论 · [商模的泛性质](./prop.quotient-module-universal.md)
所属主题 · [商空间](./def.quotient-vs.md)

设 $U \subseteq V$ 是子空间、$\pi : V \to V/U$ 是自然商映射。则对每个线性映射 $T : V \to W$ 满足 $U \subseteq \ker T$，存在**唯一**的线性映射 $\overline{T} : V/U \to W$ 满足

$$T = \overline{T} \circ \pi$$

反过来，若 $T$ 能这样分解，则 $U \subseteq \ker T$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.quotient-universal-vs.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.quotient-universal-vs.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3E Exercise 19, p. 104（分解存在的充要条件，唯一性由商映射的满射性推出）

> 说明见 `notes/thm.quotient-universal-vs.md`

引用：`thm.quotient-universal-vs`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
