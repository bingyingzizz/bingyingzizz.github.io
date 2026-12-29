# de Rham 上同调　`def.de-rham-complex`　·　说明
根 `../`

**它测什么**：$H^{k} = 0$ 意味着「闭就恰当」；$H^{k} \ne 0$ 说明存在闭而不恰当的形式。

$\mathbb{R}^{2}\setminus\{0\}$ 上的角形式 $\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^{2}+y^{2}}$ 闭而不恰当，它的类生成 $H^{1}_{\mathrm{dR}}(\mathbb R^2\setminus\{0\})\cong\mathbb R$（由光滑收缩至单位圆及圆周上同调的计算），沿分段光滑闭曲线积分再除以 $2\pi$，所得就是绕原点的圈数。

**de Rham 定理。** 闭形式在光滑奇异单形链上的积分给出自然同构 $H^k_{\mathrm{dR}}(M)\cong H^k_{\mathrm{sing}}(M;\mathbb R)$。

**Betti 数。** 紧致无边光滑流形上，有限维性以及与整同调秩的比较见 `thm.compact-de-rham-betti`。无论是否紧致，当 $k>\dim M$ 时，$k$-形式空间已经为零。

**局部与整体。** 在每个坐标球上，Poincaré 引理保证正次数的闭形式都是恰当形式。局部原形式未必能拼成整体原形式。

> 续见 notes/def.de-rham-complex.2.md
