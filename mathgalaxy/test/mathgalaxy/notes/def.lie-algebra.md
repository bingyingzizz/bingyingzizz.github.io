# Lie 代数　`def.lie-algebra`　·　说明
根 `../`

**Jacobi 是「括号来自求导」的痕迹**：把 Jacobi 改写成 $[X,[Y,Z]] = [[X,Y],Z] + [Y,[X,Z]]$，读法是「$[X,\cdot]$ 是导子」。向量场给出一个具体实例，见 `prop.vector-fields-lie-algebra`。

**反称与 Jacobi 不能互相替换**：反称说的是「括号看两个变元的次序」，Jacobi 说的是「括号与自己的相容性」。两者合起来才让通用包络代数一类构造有意义。

**$\mathbb{R}^{3}$ 的叉积。** 叉积 $u \times v$ 双线性且反称，见 `prop.cross-product-laws`。Jacobi 恒等式还须另行验证，它来自三重向量积的展开式
$$u\times(v\times w)=\langle u,w\rangle v-\langle u,v\rangle w.$$
按`def.cross-product` 的坐标公式，左边的第一分量是
$$u_2(v_1w_2-v_2w_1)-u_3(v_3w_1-v_1w_3)=v_1(u_2w_2+u_3w_3)-w_1(u_2v_2+u_3v_3).$$
右端加减 $u_1v_1w_1$，得 $v_1\langle u,w\rangle-w_1\langle u,v\rangle$，另两个分量由轮换下标得到。把展开式对 $u,v,w$ 轮换后相加，六项两两相消，即得 Jacobi 恒等式。

> 续见 notes/def.lie-algebra.2.md
