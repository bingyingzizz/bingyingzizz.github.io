# imp.q23-harmonic-conjugate-local · implication · draft translation

To apply `thm.harmonic-conjugate`, note that an open disk is convex. Two paths with the same endpoints can be homotoped along straight segments with endpoints fixed. Thus an open disk is simply connected, so the existence theorem for simply connected domains applies to each open disk inside $\Omega$. A global $v$ need not exist. Take $u(z)=\log|z|$. On the punctured plane, $u_x=x/(x^2+y^2)$ and $u_y=y/(x^2+y^2)$. Differentiating again and adding gives $\Delta u=0$. If on the punctured plane there were a `def.harmonic-conjugate` $v$, then by `thm.cauchy-riemann`, $v_x=-u_y$ and $v_y=u_x$. Along the unit circle set $\varphi(t)=v(\cos t,\sin t)$; by `thm.chain-rule-multi`, 

> continued in proofs/imp.q23-harmonic-conjugate-local.en.3.md
