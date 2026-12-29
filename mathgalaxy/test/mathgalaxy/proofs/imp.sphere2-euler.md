# 从正四面体边界径向投影
`imp.sphere2-euler` · 推出 · strong 边 · 根 `../`

`ex.sphere` 球面 S² + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.euler-characteristic` Euler 示性数 → `prop.sphere2-euler` 二维球面的 Euler 示性数

将正四面体的中心置于原点。因四面体有界、凸且原点在内部，每条从原点出发的射线在其中截出以原点起始的闭线段，除远端外各点都是内点。故边界到 `ex.sphere` 的径向投影 $x\mapsto x/\|x\|$ 为连续双射。边界是有限个紧三角形的并，球面为 Hausdorff 空间，故由 `prop.homeomorphism-criteria` 此映射是同胚。由 `thm.euler-characteristic` 得 $\chi(S^2)=4-6+4=2$。
