# 把反射粘合的圆柱分成两个莫比乌斯带
`dep.eulercharnonor-klein` · 推出 · strong 边 · 根 `../`

`ex.klein-bottle` 克莱因瓶 + `def.mobius-band` 莫比乌斯带 + `def.connected-sum` 连通和 + `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩 + `prop.eulerchar-nonorientable` Euler 示性数与不可定向亏格 + `thm.classification-surfaces` 闭曲面分类定理 + `prop.rp2-mobius-complement` 实射影平面去盘的莫比乌斯带模型 + `prop.rp2-orientation` 实射影平面的闭性与定向性 → `prop.klein-bottle-decomposition` 克莱因瓶的连通和分解

各半圆中点为原点取线性坐标 $u\in[-1,1]$，反射便为 $u\mapsto-u$。两块分别按 `def.mobius-band` 的矩形模型构成莫比乌斯带。两半圆的共同端点扫出的两段经首尾交叉粘合成为同一个边界圆。先在两块内部作反射识别、再沿公共边界粘合，与原来商构造生成相同等价

> 续见 proofs/dep.eulercharnonor-klein.3.md
