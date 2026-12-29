# imp.flow-lie-derivative · implication · draft translation

**(1)** Fix $p$ and $t$, and write $q=\varphi_t(p)$. By `thm.maximal-flow` the domain of the maximal flow is open; for sufficiently small $h$, on a neighborhood of $p$ we have $\varphi_{t+h}=\varphi_h\circ\varphi_t$. By `prop.differential-chain-rule`, $(\mathrm d\varphi_{t+h})_p=(\mathrm d\varphi_h)_q\circ(\mathrm d\varphi_t)_p$, and by the composition law in `prop.tensor-pullback-laws` and the definition of pullback,
$$(\varphi_{t+h}^*T)_p=L\bigl((\varphi_h^*T)_q\bigr),$$
where $L$ pulls a tensor at $q$ back along $(\mathrm d\varphi_t)_p$ to $p$. The map $L$ is linear between finite-dimensional spaces and independent of $h$, so it commutes with differentiation with respect to $h$. D

> continued in proofs/imp.flow-lie-derivative.en.3.md
