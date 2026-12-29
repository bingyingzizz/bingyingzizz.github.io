# Fréchet 导数　`thm.frechet-derivative`　·　说明
根 `../`

**有界性不能从余项推出。** 给有限支撑序列空间 $c_{00}$ 配上 $\ell^2$ 范数，令 $T(x)=\sum_n n x_n$。取 $f=T$，线性逼近的余项恒为零，但 $T(e_n)=n$，故 $T$ 无界。要求线性主部有界，才能保证可微蕴含连续。

唯一性、方向导数、链式法则与线段上的中值估计见 `prop.frechet-calculus`。Banach 空间中导数是有界线性同构时的局部可逆条件见 `thm.inverse-function-banach`。

**与其他微分的联系。** 一元实导数和欧氏空间的全微分（`def.total-differential`）都是特例。选定坐标后，后者由 Jacobian 矩阵表示。流形上的微分（`def.differential-map`）则作用在切空间之间。

> 续见 notes/thm.frechet-derivative.2.md
