# Green 第二公式　`thm.green-second-identity`
Green 第二公式（Green’s second identity）
layer 46 · 定理 · 微分形式、积分与 de Rham · 微分几何
[在星图里打开](../#n=thm.green-second-identity)　·　[节点索引](../index.md)

设 $(M,g)$ 是紧致定向的带边黎曼流形，$u,v$ 是光滑实函数。边界取诱导度量和外法向在前的诱导定向，$\mathrm dV,\mathrm dA$ 分别为流形和边界的体积形式。沿边界令 $N$ 为外单位法向量，记 $\partial_N f=\mathrm df(N)$，取 $\Delta_g f=\operatorname{div}(\nabla_g f)$。则

$$\int_M(u\Delta_g v-v\Delta_g u)\,\mathrm dV=\int_{\partial M}(u\,\partial_N v-v\,\partial_N u)\,\mathrm dA.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.green-second-identity.2.md)

refs: John M. Lee, Introduction to Smooth Manifolds, 2nd ed., Problems 16-13, 16-14(a), pp. 436–437（拉普拉斯算子符号相反）

## 说明
若边界为空，或两个函数在边界上都取零值，则右端为零。这时在积分中可将 Laplace–Beltrami 算子从一个函数移到另一个函数上。

引用：`thm.green-second-identity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
