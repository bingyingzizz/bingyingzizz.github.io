# 匹配 Taylor 多项式，再以局部有限的光滑权重延拓
`imp.kneser-glaeser-compact` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理

为每个中心选最近点 $a_c\in A$，在 $A$ 外令 $H=\sum\theta_{r,c}P_{a_c}$，在 $A$ 上取 $H(a)=P_a(a)$。给 $x\notin A$ 选最近点 $b\in A$。各活动项满足 $|x-a_c|\le10r\le5\rho(x)$。在求导时固定 $b$，利用 $\sum\theta_{r,c}=1$、乘积公式和 (1)，得
$$D^\alpha H(x)-D^\alpha P_b(x)=o(\rho(x)^{k-|\alpha|}).$$
将 $D^\alpha H$ 在 $A$ 上的候选值定义为 $D^\alpha P_a(a)$，所得函数记作 $H_\alpha$。对任意 $a\in A$ 和 $x\to a$，以 $r=|x-a|$ 在 (1) 中比较 $P_b,P_a$（若 $x\in A$ 则取 $b=x$），得到
$$H_\alpha(x)=D^\alpha P_a(x)+o(|x-a|^{k-|\alpha|}).$$
故各 $H_\alpha$ 连续；$|\alpha|<k$ 时，取右端的一次展开知 $H_\alpha$ 在 $a$ 处的第 $j$ 个

> 续见 proofs/imp.kneser-glaeser-compact.7.md
