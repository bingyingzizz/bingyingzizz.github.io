# imp.linear-ode-system · implication · draft translation

**Existence on compact subintervals.** Let $J\subseteq I$ be a nondegenerate compact interval containing $s_0$. Denote the largest absolute value of the matrix entries by $|M|$; an order-$n$ matrix $M$ and an $n$-row matrix $P$ satisfy $|MP|\le n|M||P|$. By `thm.evt` choose $L>0$ so that on $J$, $n|A|\le L$. Set
$$P_0=X_0,\qquad P_{j+1}(s)=\int_{s_0}^s A(t)P_j(t)\,\mathrm dt.$$
Inductively every term is continuous; by `prop.integrable-examples` one may integrate entrywise. Integrating absolute values between $s_0$ and $s$, induction gives
$$|P_j(s)|\le |X_0|\frac{L^j|s-s_0|^j}{j!}.$$
Replacing $|s-s_0|$ by the length of $J$, the resulting majorants are summable by `prop.exp-convergence`. By 

> continued in proofs/imp.linear-ode-system.en.3.md
