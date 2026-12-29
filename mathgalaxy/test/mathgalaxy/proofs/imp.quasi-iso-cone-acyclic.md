# 读出锥短正合列中两个相邻的连接态射
`imp.quasi-iso-cone-acyclic` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `thm.long-exact` 长正合列 → `prop.quasi-iso-cone-acyclic` 拟同构的锥判据

对 $0\to L\to M(f)\to K[1]\to0$ 应用`thm.long-exact`。按`def.mapping-cone`的微分，分次截面 $x\mapsto(x,0)$ 在闭链子对象上取微分得到 $(0,fx)$，故连接态射为 $H^{n+1}(f)$。于是有正合段
$$H^n(K)\xrightarrow{H^n(f)}H^n(L)\to H^n(M(f))\to H^{n+1}(K)\xrightarrow{H^{n+1}(f)}H^{n+1}(L).$$
若两端箭头为同构，则进入中项的箭头为零，离开中项的箭头也为零，正合性迫使中项为零。反之，若锥上同调全为零，则 $H^n(f)$ 前后均为零对象，故既单又满，在阿贝尔范畴中即为同构。
