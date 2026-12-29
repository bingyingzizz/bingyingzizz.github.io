# 有限域的子域判据　`thm.finite-field-subfield`
有限域的子域判据
layer 28 · 定理 · 有限域 · 抽象代数
[在星图里打开](../#n=thm.finite-field-subfield)　·　[节点索引](../index.md)

设 $p$ 为素数，$m,n\ge1$。存在保单位域嵌入 $\mathbb F_{p^m}\hookrightarrow\mathbb F_{p^n}$ 当且仅当 $m\mid n$；此时像为唯一的 $p^m$ 元子域。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.finite-field-degree-model`](../nodes/prop.finite-field-degree-model.md) 有限域扩张的次数与分裂域

- …另有出边，续页见 [第 4 页](./thm.finite-field-subfield.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.finite-field-subfield.2.md)

refs: K. Conrad, Finite Fields, Theorems 2.7 and 2.8, p. 5

## 说明
唯一的是嵌入的像，不是嵌入映射本身。例如四元域到自身有恒等映射和 $x\mapsto x^2$ 两个不同的域自同构，见 `thm.finite-field-galois`。

引用：`thm.finite-field-subfield`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
