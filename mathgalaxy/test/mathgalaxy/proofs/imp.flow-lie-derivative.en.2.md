# imp.flow-lie-derivative · implication · draft translation

**(1)** Fix $p$ and $t$, and write $q=\varphi_t(p)$. By `thm.maximal-flow`, the domain of the maximal flow is open, and for sufficiently small $h$, on some neighborhood of $p$ we have $\varphi_{t+h}=\varphi_h\circ\varphi_t$. By `prop.differential-chain-rule`, $(\mathrm d\varphi_{t+h})_p=(\mathrm d\varphi_h)_q\circ(\mathrm d\varphi_t)_p$, and by the composition law of `prop.tensor-pullback-laws` and the definition of pullback,
$$(\varphi_{t+h}^*T)_p=L\bigl((\varphi_h^*T)_q\bigr),$$
where $L$ pulls tensors at $q$ back to $p$ via $(\mathrm d\varphi_t)_p$. $L$ is a linear map between two finite-dimensional spaces and does not depend on $h$, so it commutes with differentiation in $h$. Dif

> continued in proofs/imp.flow-lie-derivative.en.3.md
