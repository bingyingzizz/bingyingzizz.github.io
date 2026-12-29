# 部分等距　`def.partial-isometry`
部分等距
layer 25 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.partial-isometry)　·　[节点索引](../index.md)

相关性质与结果 · [部分等距的等价判据](./prop.partial-isometry-criteria.md) · [酉算子是部分等距](./prop.unitary-partial.md)

设 $H$ 是 Hilbert 空间，$u \in B(H)$。称 $u$ 是**部分等距**（partial isometry），若 $u^*u$ 是正交投影（记 $P = u^*u$）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.partial-isometry.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.partial-isometry.3.md)

refs: Universidad de los Andes, Lecture Notes Functional Analysis, Definition 5.62 and Theorem 5.63；W. Rudin, Functional Analysis, 2nd ed., discussion following Theorem 12.35, pp. 332–333（以核的正交补上等距描述部分等距）

## 说明
这里的伴随算子由 `thm.adjoint-hilbert` 给出。初始空间为 $(\ker u)^\perp$，最终空间为 $\operatorname{im}u$。等价判据见 `prop.partial-isometry-criteria`。

引用：`def.partial-isometry`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
