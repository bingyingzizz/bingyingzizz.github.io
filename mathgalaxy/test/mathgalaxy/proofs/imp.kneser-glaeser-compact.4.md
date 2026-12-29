# 匹配 Taylor 多项式，再以局部有限的光滑权重延拓
`imp.kneser-glaeser-compact` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理

**由多项式构造延拓。** 在 $A$ 外记 $\rho(x)=\operatorname{dist}(x,A)$。对每个二进尺度 $r=2^j$（$j\in\mathbb Z$），取网格 $(r/(2\sqrt d))\mathbb Z^d$ 中满足 $3r\le\rho(c)\le9r$ 的中心 $c$。置 $\varphi_{r,c}(x)=\varphi((x-c)/r)$，其中 $\varphi$ 光滑非负，在半径 $1/2$ 的球上为一，在单位球外为零。例如令 $u(t)=e^{-1/t}$（$t>0$），其余处取零，取
$$\varphi(z)=\frac{u(1-|z|^2)}{u(1-|z|^2)+u(|z|^2-1/4)}.$$
这里 $t>0$ 时 $u$ 的各阶导数都是 $e^{-1/t}$ 乘以 $1/t$ 的多项式（逐阶求导即得）。指数衰减快于任意幂，故这些导数及其除以 $t$ 后的值从右趋零；与左侧零函数逐阶拼接，$u$ 光滑。对 $x\notin A$ 选

> 续见 proofs/imp.kneser-glaeser-compact.5.md
