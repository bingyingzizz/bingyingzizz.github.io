# 完备性定理　`thm.completeness-first-order`
一阶逻辑完备性定理（Gödel）：$\Gamma \vdash \varphi \iff \Gamma \vDash \varphi$
layer 16 · 定理 · 一阶语言与公式 · 数理逻辑
[在星图里打开](../#n=thm.completeness-first-order)　·　[节点索引](../index.md)

对带等号的一阶语言中的任意公式集 $\Gamma$ 和公式 $\varphi$，有
$$\Gamma\vdash\varphi\quad\iff\quad\Gamma\models\varphi.$$
右边要求在每个结构与赋值下，只要 $\Gamma$ 的所有公式同时为真，$\varphi$ 也为真。等价地，$\Gamma$ 一致当且仅当它可满足。语言的符号集和 $\Gamma$ 都可以不可数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.completeness-first-order.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.completeness-first-order.5.md)

refs: Herbert B. Enderton, A Mathematical Introduction to Logic, 2nd ed. (Academic Press, 2001), §2.5, Completeness Theorem, pp.135–142（本图 Hilbert 演算下 Henkin 构造为自证）

> 说明见 `notes/thm.completeness-first-order.md`

引用：`thm.completeness-first-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
