# 对尾部因子取主值对数
`imp.canonical-product` · 推出 · strong 边 · 根 `../`

`prop.elementary-factor-estimate` Weierstrass 初等因子估计 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `def.logarithm-branch` 对数与幂的分支 + `prop.exp-local-inverse` 指数函数的局部逆 → `lem.canonical-product` 初等因子乘积的收敛与零点

固定 $R>0$。仅有有限个 $|a_n|\le R$，否则和式中有无穷多项至少为 $1$。令 $u_n(z)=E_{p_n}(z/a_n)-1$。由 `prop.elementary-factor-estimate`，舍去有限项后，对 $|z|\le R$ 有
$$|u_n(z)|=|E_{p_n}(z/a_n)-1|\le (R/|a_n|)^{p_n+1}\le\tfrac12.$$
取 `def.logarithm-branch` 中限制到右半平面的主支，导数为 $1/z$（由 `prop.exp-local-inverse` 对指数的逆函数求导）。由于沿线段 $1+tu$ 有 $|1+tu|\ge1/2$，
$$|\operatorname{Log}(1+u)|=\left|\int_0^1\frac{u}{1+tu}\,\mathrm dt\right|\le 2|u|.$$
由 `prop.weierstrass-m-test`，尾部对数级数在闭盘上一致收敛。部分和一致有界，取指数后仍一

> 续见 proofs/imp.canonical-product.2.md
