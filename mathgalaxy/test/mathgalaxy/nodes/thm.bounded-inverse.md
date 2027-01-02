# 逆算子定理　`thm.bounded-inverse`
逆算子定理：双射有界算子的逆也有界
layer 28 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.bounded-inverse)　·　[节点索引](../index.md)

设 $E, F$ 是同一标量域上的 Banach 空间，$u \in B(E, F)$ 是**双射**。则 $u^{-1} : F \to E$ 也是有界线性算子，即 $u$ 是同胚。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.complemented-subspace-criterion`](../nodes/thm.complemented-subspace-criterion.md) 可补子空间的判别
- ⇒ [`thm.closed-graph`](../nodes/thm.closed-graph.md) 闭图像定理

- …另有出边，续页见 [第 4 页](./thm.bounded-inverse.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.bounded-inverse.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Corollaries 2.12(b)–(c), pp. 49–50

## 说明
这里要求双射线性算子本身有界，且定义域与值域都完备。结论是全局的。非线性的逆函数定理则以某一点处导数可逆等条件保证局部可逆。

引用：`thm.bounded-inverse`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
