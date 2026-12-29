# 余微分的平方与形式伴随　`prop.codifferential-adjoint`
余微分的平方为零且为外微分的形式伴随
layer 38 · 定义 · 微分形式、积分与 de Rham · 微分几何
[在星图里打开](../#n=prop.codifferential-adjoint)　·　[节点索引](../index.md)

所属主题 · [余微分](./def.codifferential.md)

在黎曼流形上有 $\delta^2=0$。在定向黎曼流形上，若 $\alpha\in\Omega^k(M)$ 与 $\beta\in\Omega^{k-1}(M)$（$1\le k\le n$）至少一个有紧支且支撑避开边界，则
$\int_M\langle\mathrm d\beta,\alpha\rangle_g\,\mathrm dV_g=\int_M\langle\beta,\delta\alpha\rangle_g\,\mathrm dV_g.$
特别地，紧致无边定向黎曼流形上的全部光滑形式都满足此公式。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.codifferential-adjoint.2.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2013), Problem 16-22(a,c), pp. 438–439; Theorem 16.11, p. 411（Stokes；紧支远离边界版本本条自证）

## 说明
带边时如果支撑触及边界，就须保留 Stokes 产生的边界项；这里不是任意自伴随算子的定义域结论。

引用：`prop.codifferential-adjoint`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
