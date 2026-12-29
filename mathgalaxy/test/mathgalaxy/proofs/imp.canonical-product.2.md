# 对尾部因子取主值对数
`imp.canonical-product` · 推出 · strong 边 · 根 `../`

`prop.elementary-factor-estimate` Weierstrass 初等因子估计 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `def.logarithm-branch` 对数与幂的分支 + `prop.exp-local-inverse` 指数函数的局部逆 → `lem.canonical-product` 初等因子乘积的收敛与零点

致收敛，极限处处非零。乘回有限的前缀，得到原乘积在闭盘上的一致收敛。由 `thm.weierstrass-convergence`，极限在开盘上全纯。前缀中每个因子只在 $a_n$ 处有单零点，故重数相加。所有因子在原点取值为一。最后让 $R$ 任意增大即可。
