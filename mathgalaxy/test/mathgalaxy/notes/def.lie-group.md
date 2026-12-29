# Lie 群　`def.lie-group`　·　说明
根 `../`

取逆映射的光滑性也可由乘法的光滑性推出，见 `prop.lie-inverse-smooth`。

**$\operatorname{GL}(n,\mathbb{R})$ 为什么是 Lie 群**：$\det : \mathbb{R}^{n^{2}} \to \mathbb{R}$ 连续，$\mathbb{R}\setminus\{0\}$ 开，所以 $\det^{-1}(\mathbb{R}\setminus\{0\})$ 在 $\mathbb{R}^{n^{2}}$ 里开，恒等映射就是一张整体图卡。乘积的矩阵元是两个因子矩阵元的多项式。由 Cramer 法则，逆矩阵的矩阵元是矩阵元的多项式除以处处非零的行列式。因此两种运算都光滑。

**$\operatorname{O}(n)$ 为什么是流形**：令 $F$ 从全体实 $n$ 阶矩阵映入实对称矩阵空间，正交群是 $F(A) = A^{\mathsf{T}}A - I$ 的零点集，$\mathrm{d}F_{A}(B) = A^{\mathsf{T}}B + B^{\mathsf{T}}A$ 在 $F^{-1}(0)$ 上满射（给定对称的 $S$，取 $B = AS/2$ 即得），于是由 `thm.regular-level-set` 得 $\dim = n^{2} - n(n+1)/2 = n(n-1)/2$。

正交矩阵之积与逆仍正交。$\operatorname{O}(n)$ 是嵌入子流形，$\operatorname{GL}(n,\mathbb{R})$ 的乘法与取逆限制到它上面仍光滑，故它是 Lie 群。

> 续见 notes/def.lie-group.2.md
