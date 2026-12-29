# imp.saft · implication · draft translation

$$F(X):=\varprojlim_{(Y,f)\in(X\downarrow G)}Y,\qquad \pi_{(Y,f)}:F(X)\to Y.$$

The projections satisfy: for a morphism $v : (Y,f)\to(Y',f')$ of $(X\downarrow G)$, $v\circ\pi_{(Y,f)}=\pi_{(Y',f')}$.

**Unit.** Since $G$ preserves limits, $\bigl(G(F(X)),\ G(\pi_{(Y,f)})\bigr)$ is a limit of the diagram $G\circ\Pi$. Moreover $\{f : X \to G(Y)\}_{(Y,f)}$ is a cone over $G\circ\Pi$ with vertex $X$ (compatibility is precisely the definition $G(v)f=f'$ of a comma-category morphism). The universal property gives a unique

$$\eta_X:X\longrightarrow G(F(X)),\qquad G(\pi_{(Y,f)})\circ\eta_X=f\quad(\forall (Y,f)\in X\downarrow G).$$

> continued in proofs/imp.saft.en.5.md
