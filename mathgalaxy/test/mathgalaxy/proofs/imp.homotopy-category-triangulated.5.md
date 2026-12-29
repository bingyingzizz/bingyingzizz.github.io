# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

$$\begin{aligned}\rho\,d(x',y,x,z)&=(-dy-f\,dx,\,gy+gfx+dz)=d\rho(x',y,x,z),\\\sigma\,d(y,z)&=(0,-dy,0,gy+dz)=d\sigma(y,z).\end{aligned}$$
显然 $\rho\sigma=1$。令 $s(x',y,x,z)=(x,0,0,0)$，它把次数降低一，且
$$(ds+sd)(x',y,x,z)=(dx,-fx,x,0)+(x'-dx,0,0,0)=(x',-fx,x,0)=(1-\sigma\rho)(x',y,x,z).$$
按 `def.homotopy`，$\sigma\rho\sim1$，所以 $\rho$ 是同伦等价。另外 $\rho\iota_a=b$，而 $\pi_a\sigma=\iota_f[1]\pi_g$，故在同伦范畴中 

> 续见 proofs/imp.homotopy-category-triangulated.6.md
