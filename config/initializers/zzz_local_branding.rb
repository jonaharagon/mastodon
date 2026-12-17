# frozen_string_literal: true

# Local (non-upstream) patch: exposes a donation page URL to the web UI and
# the instance API without editing upstream files.
#
# There is no admin form field. Set the value with:
#   bin/rails runner "Setting.donation_page_url = 'https://example.com/donate'"

module LocalBranding
  module InitialStateMeta
    private

    def default_meta_store
      super.merge(donation_page_url: Setting.donation_page_url)
    end
  end

  module InstanceUrls
    def configuration
      super.tap { |config| config[:urls][:donation] = Setting.donation_page_url }
    end
  end
end

Rails.application.config.to_prepare do
  # Raise at boot (so also during assets:precompile) if upstream renames these,
  # rather than silently losing the link after an upgrade.
  InitialStateSerializer.instance_method(:default_meta_store)
  REST::InstanceSerializer.instance_method(:configuration)

  InitialStateSerializer.prepend(LocalBranding::InitialStateMeta)
  REST::InstanceSerializer.prepend(LocalBranding::InstanceUrls)
end
