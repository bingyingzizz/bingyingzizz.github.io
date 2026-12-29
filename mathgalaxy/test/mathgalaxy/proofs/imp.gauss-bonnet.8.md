# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

形把局部版写成带内角 $\beta_{j}$ 的形式：
$$\int_{T}K\,\mathrm{d}A+\int_{\partial T}k_{g}\,\mathrm{d}s = \beta_{1}+\beta_{2}+\beta_{3}-\pi .$$
（这就是第一步的局部版：把 $\int\mathrm{d}\theta = 2\pi$ 换成「沿三角形边界的转角 = $2\pi-$ 外角和 = 内角和 $-\pi$」。）
把所有三角形相加：
- **边的项**：每条内部边被两个三角形各走一次、方向相反，$\int k_{g}$ 相消；边界边只走一次，留下 $\int_{\partial M}k_{g}$；
- **角的项**：内部顶点周围的内角合起来恰是 $2\pi$，每个内部

> 续见 proofs/imp.gauss-bonnet.9.md
