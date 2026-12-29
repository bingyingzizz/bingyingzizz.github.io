# Hartogs 定理　`thm.hartogs`
Hartogs 定理 —— ZF 中即可证明
layer 11 · 定理 · 基数与等势 · 集合论
[在星图里打开](../#n=thm.hartogs)　·　[节点索引](../index.md)

对任意集合 $X$，都存在不能单射进 $X$ 的序数。其中最小的一个记作 $\aleph(X)$，称为 $X$ 的 **Hartogs 数**，也称 Hartogs 序数。换言之，$\aleph(X)$ 是满足下式的唯一序数 $\alpha$：

$$\neg(\alpha\hookrightarrow X)\ \wedge\ \forall\beta\in\alpha\ (\beta\hookrightarrow X)$$

其中 $\beta\hookrightarrow X$ 表示存在从 $\beta$ 到 $X$ 的单射。

## 它能推出什么 / 谁在用它
- ⇒ [`lem.zorn`](../nodes/lem.zorn.md) Zorn 引理
- ⇒ [`prop.compact-vs-sequential`](../nodes/prop.compact-vs-sequential.md) 紧与列紧的双向反例

- …另有出边，续页见 [第 4 页](./thm.hartogs.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.hartogs.2.md)

refs: Hartogs (1915)；A. Marks, Set Theory (2026-01-31), Theorem 9.6, pp. 39–40

> 说明见 `notes/thm.hartogs.md`

引用：`thm.hartogs`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
