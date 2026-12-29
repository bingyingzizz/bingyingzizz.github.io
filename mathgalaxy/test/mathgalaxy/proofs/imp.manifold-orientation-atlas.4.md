# 比较坐标标架并逐卡粘合方向
`imp.manifold-orientation-atlas` · 推出 · strong 边 · 根 `../`

`def.orientable-manifold` 可定向流形 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 → `prop.manifold-orientation-atlas` 定向的图册判据

在无边正维图卡上可以反射第一坐标。半空间图卡在 $n\ge2$ 时也可反射第一坐标而保持末坐标不变。这样可使每张负号卡变正；全体正向卡组成极大定向图册。反之，把定向图册的符号全取正便给出定向，极大性保证取回原图册。

取通常定向的 $[a,b]$，$a<b$。左端卡 $x=a-t$ 反向，右端卡 $x=t-b$ 保向。任一合法端点卡在端点取零，在邻近内点取负，故左端导数非正，右端导数非负；由逆卡链式法则二者都不为零。因此两端强制异号，整体反向后仍有一端为负。
