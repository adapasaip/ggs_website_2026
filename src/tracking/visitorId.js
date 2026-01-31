import Cookies from 'js-cookie';

export const getVisitorId = () => {
  let visitorId = Cookies.get('gagellan_visitor_id');

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    Cookies.set('gagellan_visitor_id', visitorId, {
      expires: 365,
      sameSite: 'Lax',
    });
  }

  return visitorId;
};
