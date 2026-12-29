# 对逐级减小的倍数作 Hahn 分解
`imp.singular-hahn-levels` · 推出 · strong 边 · 根 `../`

`thm.hahn-decomposition` Hahn 分解定理 + `prop.measure-difference-signed` 正测度之差构造符号测度 + `prop.measure-basic` 测度的基本性质 + `def.mutually-singular` 相互奇异 → `lem.singular-or-lower-bound` 要么奇异、要么有下界

对每个正整数 $n$，取有限符号测度 $\nu-\mu/n$ 的 Hahn 分解 $X=P_n\sqcup N_n$。若某个 $\mu(P_n)>0$，则取 $E=P_n$、$\varepsilon=1/n$，由正集的定义，其每个可测子集上的差测度都非负。否则 $P=\bigcup_nP_n$ 满足 $\mu(P)=0$。令 $N=X\setminus P$，则每个 $n$ 都有 $N\subseteq N_n$，故 $\nu(N)\le\mu(N)/n$。由 $\mu$ 有限得 $\nu(N)=0$，即 $\nu\perp\mu$。
