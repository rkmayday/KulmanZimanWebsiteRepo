-- Opens 2 ready-to-send emails in Apple Mail from ryder@zimansites.com (nothing is sent automatically).
-- Run on the Mac:  osascript leads/drafts-2026-12-06.applescript   (or paste the Terminal command Claude gave)
tell application "Mail"
	set m to make new outgoing message with properties {sender:"ryder@zimansites.com", subject:"Quick idea for the Stanley Contracting website", visible:true, content:"Hi Marcus,

I came across Stanley Contracting while looking at roofers in Ocean County and checked out your website. A couple of things stood out on my phone: the page slides sideways because it's wider than the screen, and the contact email is a Gmail address, which can make a solid company look smaller than it is.

I build custom websites for contractors, and I'd like to make you a free preview of a new home page. It would put your GAF Master Elite certification and your before and after jobs front and center. No cost and no commitment, you just take a look and tell me what you think.

Want me to put one together?

Ryder Ziman
Ziman Sites
zimansites.com"}
	tell m to make new to recipient at end of to recipients with properties {address:"marcus.stanley460@gmail.com"}

	set m2 to make new outgoing message with properties {sender:"ryder@zimansites.com", subject:"Free website preview for A.G.G. Landscaping", visible:true, content:"Hi,

I came across A.G.G. Landscaping & Home Improvements and checked out your website. On phones, the About Us text gets stretched with big gaps between the words, and the home page has very little text, which makes it harder for people to find you on Google.

I build custom websites for local businesses, and I'd like to make you a free preview of a new home page with a real portfolio of your jobs and a simple estimate form. No cost and no commitment, you just take a look and tell me what you think.

Want me to put one together?

Ryder Ziman
Ziman Sites
zimansites.com"}
	tell m2 to make new to recipient at end of to recipients with properties {address:"agglandscapinghomeimpro@gmail.com"}
	activate
end tell
