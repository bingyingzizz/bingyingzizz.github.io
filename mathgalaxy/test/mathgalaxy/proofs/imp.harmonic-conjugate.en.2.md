# imp.harmonic-conjugate · implication · draft translation

By $u\in C^2(\Omega)$, all first partial derivatives of $P,Q$ are continuous. By $\Delta u=0$, $Q_x-P_y=u_{xx}+u_{yy}=0$, i.e. $\omega$ is a closed form, $Q_x=P_y$.

**Step 2: Primitives on small rectangles.** Let $D$ be an open rectangle with sides parallel to the coordinate axes and closure contained in $\Omega$. Fix $(x_0,y_0)\in D$ and define on $D$

$$V(x,y):=\int_{x_0}^{x}P(s,y_0)\,\mathrm{d}s+\int_{y_0}^{y}Q(x,t)\,\mathrm{d}t.$$

By the fundamental theorem of calculus, $V_y=Q$. Since $Q_x$ is continuous, hence bounded, on the closure of $D$, one may differentiate with respect to $x$ under the integral sign. Using $Q_x=P_y$ and the Newton–Leibniz formula gives

> continued in proofs/imp.harmonic-conjugate.en.3.md
