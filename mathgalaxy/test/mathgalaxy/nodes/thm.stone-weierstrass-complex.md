# Stone–Weierstrass（复情形）　`thm.stone-weierstrass-complex`
Stone–Weierstrass 定理（复情形）
layer 33 · 定理 · C(K) 与 Stone–Weierstrass · 泛函分析
[在星图里打开](../#n=thm.stone-weierstrass-complex)　·　[节点索引](../index.md)

特例 · [Weierstrass 多项式逼近定理](./thm.weierstrass-polynomial-approximation.md)

设 $K$ 紧 Hausdorff，$A \subseteq C(K, \mathbb{C})$ 是含单位的子代数、分离点，且**对共轭封闭**（$f \in A \implies \bar f \in A$）。则 $\overline A = C(K, \mathbb{C})$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.stone-weierstrass-complex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./thm.stone-weierstrass-complex.6.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 7.33, p. 165（原书要求没有公共零点，这里取含单位的情形）

## 说明
在单位圆上，由坐标函数 $z$ 生成的含单位复多项式代数分离点，却不对复共轭封闭。检测一致逼近 $\bar z$ 的障碍可用连续线性泛函 $f\mapsto\oint_{S^1}f(z)\,dz$。

引用：`thm.stone-weierstrass-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
