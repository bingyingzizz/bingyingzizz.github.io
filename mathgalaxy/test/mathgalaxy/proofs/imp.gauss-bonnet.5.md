# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

第二项用斯托克斯公式。角点处可先在局部坐标中用与两侧光滑衔接的小弧替换角点附近的两段边界；因两侧正则且方向不反向，取尺度趋于零时，改动区域面积及新旧弧长均趋于零。联络形式和其外微分在该局部闭邻域有界，故沿这些小弧和小区域的积分趋零，在光滑边界上应用 Stokes 后取极限即得分段光滑边界的等式。这里取极限的是联络形式积分，不是角点处曲率积分；外角项由前面的切线总转角单独计入。

> 续见 proofs/imp.gauss-bonnet.6.md
