# Gram–Schmidt 正交化
`dep.qr-gs` · 推出 · strong 边 · 根 `../`

`thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `def.orthonormal-family` 标准正交族 + `def.induced-norm` 诱导范数与距离 + `def.rank` 秩 + `def.triangular-matrix` 三角矩阵 → `thm.qr-decomposition` QR 分解

若列相关，则必有某个 $r_{kk}=0$，否则 $R$ 的对角元全非零，可从末行起逐行回代，故 $R$ 可逆。又 $Q^{\dagger}Q=I$，所以 $QRx=0$ 蕴含 $Rx=0$，继而 $x=0$，与列相关矛盾。将 $Q$ 的第 $k$ 列和 $R$ 的第 $k$ 行同时变号，乘积及对角元不变，得到另一分解。

> 零残差意味着当前列已经落在所选方向张成的空间中。
