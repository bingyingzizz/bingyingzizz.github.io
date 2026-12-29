# Cartan 公式　`thm.cartan-formula`　·　说明
根 `../`

Lie 导数只用到零时刻附近的局部流，不要求流形紧或向量场完备。对最高次形式，第二条推论总是适用，因为再取一次外微分必为零。

**闭性条件。** 在 $\mathbb R^2$ 上取 $X=\partial_x$、$\omega=x^2\,\mathrm dy$。此时 $\iota_X\omega=0$，而 $\mathcal L_X\omega=\iota_X\mathrm d\omega=2x\,\mathrm dy$ 的外微分是 $2\,\mathrm dx\wedge\mathrm dy\ne0$，所以结果甚至不闭。

**内乘的符号。** 在第一个槽内乘时，对一形式有 $(\mathcal L_X\omega)(Y)=X(\omega(Y))-\omega([X,Y])$。若对 $k\ge1$ 次形式改用最后一个槽的内乘 $j_X=(-1)^{k-1}\iota_X$，由于 $\mathrm d\omega$ 的次数为 $k+1$，公式变为
$$\mathcal L_X\omega=(-1)^{k-1}\mathrm d(j_X\omega)+(-1)^k j_X(\mathrm d\omega).$$
例如在实线上取 $X=\partial_x$、$\omega=x\,\mathrm dx$，得到 $\mathcal L_X\omega=\mathrm dx$。

> 续见 notes/thm.cartan-formula.2.md
