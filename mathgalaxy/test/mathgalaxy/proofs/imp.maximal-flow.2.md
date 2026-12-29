# 拼接积分曲线并平移极大区间
`imp.maximal-flow` · 推出 · strong 边 · 根 `../`

`def.maximal-flow` 极大流 + `thm.flow-local` 局部流 → `thm.maximal-flow` 极大流定理

**极大流的群性质。** 设 $t\in J_q$。曲线 $s\mapsto\varphi_{s+t}(q)$ 在区间 $\{s:s+t\in J_q\}$ 上是从 $\varphi_t(q)$ 出发的积分曲线，由极大性，这个区间含于 $J_{\varphi_t(q)}$，且在其上 $\varphi_{s+t}(q)=\varphi_s(\varphi_t(q))$。特别地 $-t\in J_{\varphi_t(q)}$，$\varphi_{-t}(\varphi_t(q))=q$。对点 $\varphi_t(q)$ 与时刻 $-t$ 用同一结论，若 $s\in J_{\varphi_t(q)}$，则 $s+t\in J_q$。这就是反向的包含。

$M_t$ 是开集 $\mathcal W$ 在时刻 $t$ 的截面，故开。刚才的等式说明 $\varphi_t(M_t)\subseteq M_{-t}$，且 $\varphi_{-t}\circ\varphi_t$ 是 $M_t$ 上的恒等映射。交换 $t$ 与 $-t$ 得另一方向，两个映射都光滑，所以互为逆微分同胚。∎
