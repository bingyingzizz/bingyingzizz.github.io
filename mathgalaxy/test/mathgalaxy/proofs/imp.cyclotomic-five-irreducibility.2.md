# 逐类计算 $[p]$ 模 $5$ 的阶
`imp.cyclotomic-five-irreducibility` · 推出 · strong 边 · 根 `../`

`prop.cyclotomic-mod-p-factorization` 分圆多项式模素数的分解 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 → `prop.cyclotomic-five-irreducibility` 第五分圆多项式在素域上的不可约性

若 $p\equiv1\pmod5$，则 $d=1$。若 $p\equiv4\pmod5$，则 $[4]\ne[1]$ 而 $[4]^2=[1]$，故 $d=2$。若 $p\equiv2\pmod5$ 或 $p\equiv3\pmod5$，则 $[p]^2=[4]\ne[1]$ 而 $[p]^4=[1]$，故 $d=4$。三种情形依次给出四个一次因子、两个二次因子，以及 $P$ 本身不可约。

> 设素数 $p\ne5$。第五分圆多项式模 $p$ 约化后，若 $p$ 模 $5$ 余 $2$ 或 $3$ 则不可约，余 $4$ 则分解为两个不同的首一不可约二次因子，余 $1$ 则分解为四个不同的首一一次因子。
