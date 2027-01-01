# 对素数分别用单位权和对数权作分部求和
`imp.pnt-lemma3` · 推出 · strong 边 · 根 `../`

`def.prime-counting` 素数计数函数 + `lem.abel-summation-integral` Abel 分部求和的积分形式 → `lem.abel-theta-pi` θ 与 π 的 Abel 变换

设 $A(t)=\sum_{p\le t}a_p$，其中求和遍历素数。对 $x\ge2$ 及在 $[2,x]$ 上连续可微的 $f$，应用 `lem.abel-summation-integral` 于 $[2,x]$ 内有限个素数点，得
$$\sum_{p\le x}a_pf(p)=A(x)f(x)-\int_2^x A(t)f'(t)\,\mathrm dt.$$

先取 $a_p=1$、$f(t)=\log t$。此时 $A(t)=\pi(t)$，左端为 $\theta(x)$，因而
$$\theta(x)=\pi(x)\log x-\int_2^x\frac{\pi(t)}{t}\,\mathrm dt.$$
再取 $a_p=\log p$、$f(t)=1/\log t$。此时 $A(t)=\theta(t)$，每项 $a_pf(p)=1$。由 $f'(t)=-1/(t\log^2 t)$ 得
$$\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2 t}\,\mathrm dt.$$
