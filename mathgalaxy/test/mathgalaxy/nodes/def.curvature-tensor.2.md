# Riemann 曲率张量　`def.curvature-tensor`　·　续页（第 2 页）
[在星图里打开](../#n=def.curvature-tensor)　·　第 1 页 [nodes/def.curvature-tensor.md](./def.curvature-tensor.md)

## 陈述（续）
设黎曼流形的度量至少为 $C^2$。其 Levi-Civita 联络定义**曲率算子**

$$R(X,Y)Z = \nabla_{X}\nabla_{Y}Z-\nabla_{Y}\nabla_{X}Z-\nabla_{[X,Y]}Z,$$

在坐标下记 $R(\partial_{i},\partial_{j})\partial_{k} = R^{\ell}_{ijk}\partial_{\ell}$，其中

$$R^{\ell}_{ijk} = \partial_{i}\Gamma^{\ell}_{jk}-\partial_{j}\Gamma^{\ell}_{ik}+\Gamma^{\ell}_{ip}\Gamma^{p}_{jk}-\Gamma^{\ell}_{jp}\Gamma^{p}_{ik},$$

并降下标 $R_{ijk\ell} = g_{\ell p}R^{p}_{ijk}$。对称性和第一 Bianchi 恒等式见 `prop.curvature-tensor-symmetries`。

> 续见 [nodes/def.curvature-tensor.3.md](./def.curvature-tensor.3.md)
