# 检验线性组合并比较两点的差
`imp.kernel-image-vs` · 推出 · strong 边 · 根 `../`

`def.kernel-image-vs` 线性映射的核 + `def.image-vs` 线性映射的像 + `def.linear-map` 线性映射 + `prop.subspace-criterion` 子空间判据 → `prop.kernel-image-vs` 线性映射的核、像与单满射判据

由线性映射的可加性，$T(0)=T(0)+T(0)$，所以 $T(0)=0$，核与像都含零。由 $T(au+bv)=aT(u)+bT(v)$，核中两向量的线性组合仍在核中，像中两向量的线性组合仍在像中。由子空间判据，二者都是子空间。由 $T(u)=T(v)\iff u-v\in\ker T$ 即得单射判据，满射判据由像的定义得到。

> 线性映射的核与像都是子空间。单射等价于核为零空间，满射等价于像为整个陪域。
