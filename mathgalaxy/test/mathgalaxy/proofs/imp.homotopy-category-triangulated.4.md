# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

还须证明 $M(f)\xrightarrow aM(gf)\xrightarrow bM(g)\xrightarrow{\iota_f[1]\pi_g}M(f)[1]$ 是导出三角。$M(a)$ 的第 $n$ 项是 $X^{n+2}\oplus Y^{n+1}\oplus X^{n+1}\oplus Z^n$，微分为
$$d(x',y,x,z)=(dx',\,-fx'-dy,\,x'-dx,\,gy+gfx+dz).$$
定义
$$\rho:M(a)\to M(g),\quad\rho(x',y,x,z)=(y+fx,z),\qquad\sigma:M(g)\to M(a),\quad\sigma(y,z)=(0,y,0,z).$$
两者都是上链映射，因为


> 续见 proofs/imp.homotopy-category-triangulated.5.md
