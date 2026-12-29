# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

**TR4，锥的情形。** 取上链映射 $f:X\to Y$ 与 $g:Y\to Z$。对上链映射 $u$，记 $\iota_u,\pi_u$ 为 `def.mapping-cone` 中的含入与投影。先设三个给定的三角是 $f,gf,g$ 的锥三角。令
$$a:M(f)\to M(gf),\quad a(x,y)=(x,gy),\qquad b:M(gf)\to M(g),\quad b(x,z)=(fx,z).$$
锥的微分是 $d(x,y)=(-dx,fx+dy)$ 等，直接代入得
$$\begin{aligned}a\,d(x,y)&=(-dx,gfx+g\,dy)=d\,a(x,y),\\b\,d(x,z)&=(-f\,dx,gfx+dz)=d\,b(x,z),\end{aligned}$$
故 $a,b$ 都是上链映射。又有


> 续见 proofs/imp.homotopy-category-triangulated.3.md
