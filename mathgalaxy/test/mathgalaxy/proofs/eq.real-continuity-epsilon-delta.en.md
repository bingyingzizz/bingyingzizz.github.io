# eq.real-continuity-epsilon-delta · implication · draft translation

prop.metric-continuity-equiv + def.real-metric-space + def.metric-continuity + def.continuous-map ⇒ def.continuous

Substitute the usual real distance in the domain and codomain

By `def.real-metric-space` the usual topology on both sides is induced by $d(x,y)=|x-y|$. Fix $x_0$ and substitute in `def.metric-continuity` the expressions
$$d(x,x_0)=|x-x_0|,\qquad d(f(x),f(x_0))=|f(x)-f(x_0)|,$$
to obtain the stated $\varepsilon$-$\delta$ condition. This characterizes only continuity of $f$ at $x_0$.

> continued in proofs/eq.real-continuity-epsilon-delta.en.2.md
