# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

*(c3) 导子是局部的。* 设 $D$ 是 $C^{\infty}(M)$ 上在 $p$ 处的导子，$f$ 在 $p$ 的某开邻域 $N$ 上恒为 $0$。取 (c2) 中支集落在 $N$ 内、$h(p)=1$ 的函数 $h$，则 $hf\equiv0$（$N$ 上 $f=0$，$N$ 外 $h=0$），故 $0=D(hf)=D(h)\,f(p)+h(p)\,D(f)=D(f)$。又 $D(1)=D(1\cdot1)=2D(1)$ 给出 $D(1)=0$，所以 $D$ 在常数上为零。

> 续见 proofs/imp.tu-tangent-space.7.md
